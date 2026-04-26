import { usePosts } from './hooks/queries/usePosts'
import { useCategories } from './hooks/queries/useCategories'
import { useProducts } from './hooks/queries/useProducts'
import type { Post } from './services/postService'
import type { Category } from './services/categoryService'
import type { Product } from './services/productService'
import { PAGINATION } from './constants'
import { Layout } from './components/layout/Layout'

function App() {
  const posts = usePosts({ current: PAGINATION.DEFAULT_CURRENT, pageSize: PAGINATION.DEFAULT_PAGE_SIZE })
  const categories = useCategories({ current: PAGINATION.DEFAULT_CURRENT, pageSize: PAGINATION.DEFAULT_PAGE_SIZE, type: 'POST', websiteId: 'my-blog' })
  const products = useProducts({ current: PAGINATION.DEFAULT_CURRENT, pageSize: PAGINATION.DEFAULT_PAGE_SIZE })

  const isLoading = posts.isLoading || categories.isLoading || products.isLoading
  const isError = posts.isError || categories.isError || products.isError
  const errorMessage = (posts.error ?? categories.error ?? products.error)?.message

  if (isLoading) return (
    <Layout>
      <div className="p-6 text-(--text)">Đang tải dữ liệu...</div>
    </Layout>
  )

  if (isError) return (
    <Layout>
      <div className="p-6 text-red-500">Lỗi: {errorMessage}</div>
    </Layout>
  )

  const postList = posts.data?.data?.result ?? []
  const postMeta = posts.data?.data?.meta
  const categoryList = categories.data?.data?.result ?? []
  const productList = products.data?.data?.result ?? []
  const productMeta = products.data?.data?.meta

  return (
    <Layout>
      <div className="p-4 max-w-225 mx-auto">

        {/* Categories */}
        <section className="mb-8">
          <h2 className="text-2xl font-medium text-(--text-h) mb-3">Danh mục</h2>
          <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
            {categoryList.map((cat: Category) => (
              <li key={cat._id} className="px-3.5 py-1.5 rounded-full bg-gray-100 text-sm text-(--text)">
                {cat.name}
              </li>
            ))}
          </ul>
        </section>

        {/* Posts */}
        <section className="mb-8">
          <h2 className="text-2xl font-medium text-(--text-h) mb-1">Bài viết</h2>
          {postMeta && (
            <p className="text-sm text-(--text) mb-3">
              Trang {postMeta.current}/{postMeta.pages} — Tổng {postMeta.total} bài
            </p>
          )}
          <ul className="flex flex-col gap-3 list-none p-0 m-0">
            {postList.map((post: Post) => (
              <li key={post._id} className="flex gap-3 items-start border border-(--border) rounded-lg p-4">
                {post.thumbnail && (
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="w-20 h-15 object-cover rounded-md shrink-0"
                  />
                )}
                <div>
                  <h3 className="m-0 mb-1 text-base font-semibold text-(--text-h)">{post.title}</h3>
                  <p className="m-0 text-xs text-(--text)">
                    {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Products */}
        <section>
          <h2 className="text-2xl font-medium text-(--text-h) mb-1">Sản phẩm</h2>
          {productMeta && (
            <p className="text-sm text-(--text) mb-3">
              Trang {productMeta.current}/{productMeta.pages} — Tổng {productMeta.total} sản phẩm
            </p>
          )}
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3 list-none p-0 m-0">
            {productList.map((product: Product) => (
              <li key={product._id} className="flex flex-col gap-2 border border-(--border) rounded-lg p-3">
                {product.thumbnail && (
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-30 object-cover rounded-md"
                  />
                )}
                <h3 className="m-0 text-sm font-medium text-(--text-h)">{product.title}</h3>
                <p className="m-0 text-sm font-semibold text-red-500">
                  {product.price.toLocaleString('vi-VN')}₫
                </p>
              </li>
            ))}
          </ul>
        </section>

      </div>
    </Layout>
  )
}

export default App
