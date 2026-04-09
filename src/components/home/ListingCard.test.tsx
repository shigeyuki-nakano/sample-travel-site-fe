import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import ListingCard from './ListingCard'
import * as likesApi from '@/lib/api/client/likes'
import { ContentResponse } from '@/lib/api/aspida/@types'

vi.mock('@/lib/api/client/likes')

const mockPostLike = vi.mocked(likesApi.postLike)
const mockDeleteLike = vi.mocked(likesApi.deleteLike)

const baseListing: ContentResponse = {
  id: 42,
  title: 'テスト宿泊施設',
  location: '沖縄県、日本',
  distance: '200km先',
  dates: '3月20日〜25日',
  price: 12000,
  rating: 4.85,
  reviewCount: 10,
  isFavorite: false,
  images: ['https://example.com/image.jpg'],
  isGuestFavorite: false,
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('ListingCard - お気に入りフック統合', () => {
  // --- タスク 3.1: フック統合 ---

  it('初期状態でisFavorite=falseの場合、ハートが未塗りつぶし状態', () => {
    render(<ListingCard listing={{ ...baseListing, isFavorite: false }} />)
    const button = screen.getByRole('button', { name: 'お気に入りに追加' })
    expect(button).toBeDefined()
  })

  it('初期状態でisFavorite=trueの場合、ハートが塗りつぶし状態', () => {
    render(<ListingCard listing={{ ...baseListing, isFavorite: true }} />)
    const button = screen.getByRole('button', { name: 'お気に入りから削除' })
    expect(button).toBeDefined()
  })

  it('ハートボタンクリック時にpostLikeが呼ばれる', async () => {
    mockPostLike.mockResolvedValue(undefined)
    render(<ListingCard listing={{ ...baseListing, isFavorite: false }} />)

    const button = screen.getByRole('button', { name: 'お気に入りに追加' })
    fireEvent.click(button)

    await waitFor(() => {
      expect(mockPostLike).toHaveBeenCalledWith(42)
    })
  })

  it('お気に入り済みのハートボタンクリック時にdeleteLikeが呼ばれる', async () => {
    mockDeleteLike.mockResolvedValue(undefined)
    render(<ListingCard listing={{ ...baseListing, isFavorite: true }} />)

    const button = screen.getByRole('button', { name: 'お気に入りから削除' })
    fireEvent.click(button)

    await waitFor(() => {
      expect(mockDeleteLike).toHaveBeenCalledWith(42)
    })
  })

  // --- タスク 3.2: ローディング無効化とエラー通知 ---

  it('API処理中はハートボタンが無効化される', async () => {
    let resolvePost: () => void
    mockPostLike.mockImplementation(() => new Promise<void>(r => { resolvePost = r }))

    render(<ListingCard listing={{ ...baseListing, isFavorite: false }} />)

    const button = screen.getByRole('button', { name: 'お気に入りに追加' })
    fireEvent.click(button)

    await waitFor(() => {
      // ボタンがdisabledになっていることを確認
      const btn = screen.getByRole('button', { name: /お気に入り/ })
      expect(btn).toHaveProperty('disabled', true)
    })

    // クリーンアップ
    resolvePost!()
  })

  it('エラー発生時にエラー通知が表示される', async () => {
    mockPostLike.mockRejectedValue(new TypeError('Failed to fetch'))
    render(<ListingCard listing={{ ...baseListing, isFavorite: false }} />)

    const button = screen.getByRole('button', { name: 'お気に入りに追加' })
    fireEvent.click(button)

    await waitFor(() => {
      const alert = screen.getByRole('alert')
      expect(alert).toBeDefined()
    })
  })
})
