import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useFavorite } from './useFavorite'
import * as likesApi from '@/lib/api/client/likes'

vi.mock('@/lib/api/client/likes')

const mockPostLike = vi.mocked(likesApi.postLike)
const mockDeleteLike = vi.mocked(likesApi.deleteLike)

beforeEach(() => {
  vi.clearAllMocks()
})

describe('useFavorite', () => {
  // --- タスク 2.1: 楽観的UI更新と基本トグル ---

  it('初期お気に入り状態を正しく反映する（false）', () => {
    const { result } = renderHook(() => useFavorite(1, false))
    expect(result.current.isFav).toBe(false)
    expect(result.current.isLoading).toBe(false)
    expect(result.current.error).toBeNull()
  })

  it('初期お気に入り状態を正しく反映する（true）', () => {
    const { result } = renderHook(() => useFavorite(1, true))
    expect(result.current.isFav).toBe(true)
  })

  it('未登録状態からトグルすると即座にisFavがtrueになり、postLikeが呼ばれる', async () => {
    mockPostLike.mockResolvedValue(undefined)
    const { result } = renderHook(() => useFavorite(1, false))

    await act(async () => {
      await result.current.toggleFavorite()
    })

    expect(result.current.isFav).toBe(true)
    expect(mockPostLike).toHaveBeenCalledWith(1)
    expect(mockDeleteLike).not.toHaveBeenCalled()
  })

  it('登録済み状態からトグルすると即座にisFavがfalseになり、deleteLikeが呼ばれる', async () => {
    mockDeleteLike.mockResolvedValue(undefined)
    const { result } = renderHook(() => useFavorite(1, true))

    await act(async () => {
      await result.current.toggleFavorite()
    })

    expect(result.current.isFav).toBe(false)
    expect(mockDeleteLike).toHaveBeenCalledWith(1)
    expect(mockPostLike).not.toHaveBeenCalled()
  })

  it('API呼び出し中はisLoadingがtrueになり、重複リクエストを防止する', async () => {
    let resolvePost: () => void
    mockPostLike.mockImplementation(() => new Promise<void>(r => { resolvePost = r }))

    const { result } = renderHook(() => useFavorite(1, false))

    let togglePromise: Promise<void>
    act(() => {
      togglePromise = result.current.toggleFavorite()
    })

    // isLoading が true の間
    expect(result.current.isLoading).toBe(true)

    // 重複呼び出しを試みる
    await act(async () => {
      await result.current.toggleFavorite()
    })
    expect(mockPostLike).toHaveBeenCalledTimes(1) // 1回のみ

    // 完了
    await act(async () => {
      resolvePost!()
      await togglePromise!
    })
    expect(result.current.isLoading).toBe(false)
  })

  // --- タスク 2.2: エラーハンドリングとロールバック ---

  it('POST 409（既に登録済み）の場合、isFavをtrueのまま維持しエラーを表示しない', async () => {
    mockPostLike.mockRejectedValue(new Error('Failed to post like: 409'))
    const { result } = renderHook(() => useFavorite(1, false))

    await act(async () => {
      await result.current.toggleFavorite()
    })

    expect(result.current.isFav).toBe(true) // 楽観的更新を維持
    expect(result.current.error).toBeNull()
  })

  it('POST 404（コンテンツ不在）の場合、isFavをロールバックしエラーを設定する', async () => {
    mockPostLike.mockRejectedValue(new Error('Failed to post like: 404'))
    const { result } = renderHook(() => useFavorite(1, false))

    await act(async () => {
      await result.current.toggleFavorite()
    })

    expect(result.current.isFav).toBe(false) // ロールバック
    expect(result.current.error).not.toBeNull()
  })

  it('DELETE 404（お気に入り不在）の場合、isFavをfalseのまま維持しエラーを表示しない', async () => {
    mockDeleteLike.mockRejectedValue(new Error('Failed to delete like: 404'))
    const { result } = renderHook(() => useFavorite(1, true))

    await act(async () => {
      await result.current.toggleFavorite()
    })

    expect(result.current.isFav).toBe(false) // 楽観的更新を維持
    expect(result.current.error).toBeNull()
  })

  it('ネットワークエラーの場合、isFavをロールバックしエラーを設定する（登録時）', async () => {
    mockPostLike.mockRejectedValue(new TypeError('Failed to fetch'))
    const { result } = renderHook(() => useFavorite(1, false))

    await act(async () => {
      await result.current.toggleFavorite()
    })

    expect(result.current.isFav).toBe(false) // ロールバック
    expect(result.current.error).not.toBeNull()
  })

  it('ネットワークエラーの場合、isFavをロールバックしエラーを設定する（解除時）', async () => {
    mockDeleteLike.mockRejectedValue(new TypeError('Failed to fetch'))
    const { result } = renderHook(() => useFavorite(1, true))

    await act(async () => {
      await result.current.toggleFavorite()
    })

    expect(result.current.isFav).toBe(true) // ロールバック
    expect(result.current.error).not.toBeNull()
  })

  it('トグル操作開始時にエラー状態がリセットされる', async () => {
    mockPostLike.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    const { result } = renderHook(() => useFavorite(1, false))

    // 最初の呼び出し → エラー
    await act(async () => {
      await result.current.toggleFavorite()
    })
    expect(result.current.error).not.toBeNull()

    // 2回目の呼び出し → エラーリセット確認
    mockPostLike.mockResolvedValueOnce(undefined)
    await act(async () => {
      await result.current.toggleFavorite()
    })
    expect(result.current.error).toBeNull()
  })
})
