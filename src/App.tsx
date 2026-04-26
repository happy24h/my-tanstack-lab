import { usePosts } from './hooks/queries/usePosts'
import { useCategories } from './hooks/queries/useCategories'
import type { Post } from './services/postService'
import type { Category } from './services/categoryService'

function App() {
  const posts = usePosts({ current: 1, pageSize: 9 })
  const categories = useCategories({ current: 1, pageSize: 9, type: 'POST', websiteId: 'my-blog' })

  const isLoading = posts.isLoading || categories.isLoading
  const isError = posts.isError || categories.isError
  const errorMessage = (posts.error ?? categories.error)?.message

  if (isLoading) return <div style={{ padding: '20px' }}>Đang tải dữ liệu...</div>
  if (isError) return <div style={{ padding: '20px' }}>Lỗi: {errorMessage}</div>

  const postList = posts.data?.data?.result ?? []
  const postMeta = posts.data?.data?.meta
  const categoryList = categories.data?.data?.result ?? []

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Categories */}
      <section style={{ marginBottom: '32px' }}>
        <h2>Danh mục</h2>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categoryList.map((cat: Category) => (
            <li
              key={cat._id}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                background: '#f0f0f0',
                fontSize: '14px',
              }}
            >
              {cat.name}
            </li>
          ))}
        </ul>
      </section>

      {/* Posts */}
      <section>
        <h2>Bài viết</h2>
        {postMeta && (
          <p style={{ color: '#666', marginBottom: '12px' }}>
            Trang {postMeta.current}/{postMeta.pages} — Tổng {postMeta.total} bài
          </p>
        )}
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '12px' }}>
          {postList.map((post: Post) => (
            <li
              key={post._id}
              style={{
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '16px',
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start',
              }}
            >
              {post.thumbnail && (
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '4px', flexShrink: 0 }}
                />
              )}
              <div>
                <h3 style={{ margin: '0 0 4px' }}>{post.title}</h3>
                <p style={{ margin: 0, fontSize: '13px', color: '#888' }}>
                  {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default App
