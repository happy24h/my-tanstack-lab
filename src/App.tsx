import { usePosts } from './hooks/queries/usePosts'
import { useCategories } from './hooks/queries/useCategories'
import { useProducts } from './hooks/queries/useProducts'
import type { Post } from './services/postService'
import type { Category } from './services/categoryService'
import type { Product } from './services/productService'
import { UI, DEFAULT_QUERY_PARAMS, PAGINATION } from './constants'

function App() {
  const posts = usePosts({
    current: PAGINATION.DEFAULT_CURRENT,
    pageSize: PAGINATION.DEFAULT_PAGE_SIZE
  })
  const categories = useCategories({
    current: PAGINATION.DEFAULT_CURRENT,
    pageSize: PAGINATION.DEFAULT_PAGE_SIZE
  })
  const products = useProducts({
    current: PAGINATION.DEFAULT_CURRENT,
    pageSize: PAGINATION.DEFAULT_PAGE_SIZE
  })

  const isLoading = posts.isLoading || categories.isLoading || products.isLoading
  const isError = posts.isError || categories.isError || products.isError
  const errorMessage = (posts.error ?? categories.error ?? products.error)?.message

  if (isLoading) return <div style={{ padding: UI.SPACING.LARGE }}>Đang tải dữ liệu...</div>
  if (isError) return <div style={{ padding: UI.SPACING.LARGE }}>Lỗi: {errorMessage}</div>

  const postList = posts.data?.data?.result ?? []
  const postMeta = posts.data?.data?.meta
  const categoryList = categories.data?.data?.result ?? []
  const productList = products.data?.data?.result ?? []
  const productMeta = products.data?.data?.meta

  return (
    <div style={{ padding: UI.SPACING.LARGE, maxWidth: UI.MAX_WIDTH_CONTAINER, margin: '0 auto' }}>
      {/* Categories */}
      <section style={{ marginBottom: UI.SPACING.EXTRA_LARGE }}>
        <h2>Danh mục</h2>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: UI.SPACING.SMALL, flexWrap: 'wrap' }}>
          {categoryList.map((cat: Category) => (
            <li
              key={cat._id}
              style={{
                padding: `6px 14px`,
                borderRadius: '999px',
                background: UI.COLORS.BG_LIGHT,
                fontSize: '14px',
              }}
            >
              {cat.name}
            </li>
          ))}
        </ul>
      </section>

      {/* Posts */}
      <section style={{ marginBottom: UI.SPACING.EXTRA_LARGE }}>
        <h2>Bài viết</h2>
        {postMeta && (
          <p style={{ color: UI.COLORS.TEXT_MUTED, marginBottom: UI.SPACING.MEDIUM }}>
            Trang {postMeta.current}/{postMeta.pages} — Tổng {postMeta.total} bài
          </p>
        )}
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: UI.SPACING.MEDIUM }}>
          {postList.map((post: Post) => (
            <li
              key={post._id}
              style={{
                border: `1px solid ${UI.COLORS.BORDER}`,
                borderRadius: UI.BORDER_RADIUS,
                padding: UI.SPACING.LARGE,
                display: 'flex',
                gap: UI.SPACING.MEDIUM,
                alignItems: 'flex-start',
              }}
            >
              {post.thumbnail && (
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  style={{
                    width: UI.THUMBNAIL_SIZE.SMALL_WIDTH,
                    height: UI.THUMBNAIL_SIZE.SMALL_HEIGHT,
                    objectFit: 'cover',
                    borderRadius: UI.BORDER_RADIUS,
                    flexShrink: 0
                  }}
                />
              )}
              <div>
                <h3 style={{ margin: '0 0 4px' }}>{post.title}</h3>
                <p style={{ margin: 0, fontSize: '13px', color: UI.COLORS.TEXT_SECONDARY }}>
                  {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Products */}
      <section>
        <h2>Sản phẩm</h2>
        {productMeta && (
          <p style={{ color: UI.COLORS.TEXT_MUTED, marginBottom: UI.SPACING.MEDIUM }}>
            Trang {productMeta.current}/{productMeta.pages} — Tổng {productMeta.total} sản phẩm
          </p>
        )}
        <ul style={{
          listStyle: 'none',
          padding: 0,
          display: 'grid',
          gridTemplateColumns: UI.THUMBNAIL_SIZE.GRID_COL,
          gap: UI.SPACING.MEDIUM
        }}>
          {productList.map((product: Product) => (
            <li
              key={product._id}
              style={{
                border: `1px solid ${UI.COLORS.BORDER}`,
                borderRadius: UI.BORDER_RADIUS,
                padding: UI.SPACING.MEDIUM,
                display: 'flex',
                flexDirection: 'column',
                gap: UI.SPACING.SMALL,
              }}
            >
              {product.thumbnail && (
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  style={{
                    width: '100%',
                    height: UI.THUMBNAIL_SIZE.MEDIUM_WIDTH,
                    objectFit: 'cover',
                    borderRadius: UI.BORDER_RADIUS
                  }}
                />
              )}
              <h3 style={{ margin: 0, fontSize: '15px' }}>{product.title}</h3>
              <p style={{ margin: 0, fontWeight: 600, color: UI.COLORS.PRICE }}>
                {product.price.toLocaleString('vi-VN')}₫
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default App
