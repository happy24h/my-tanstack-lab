import { useQuery } from '@tanstack/react-query'
import { getCategories, categoryKeys, type GetCategoriesParams } from '../../services/categoryService'

export const useCategories = (params: GetCategoriesParams = {}) => {
  return useQuery({
    queryKey: categoryKeys.list(params),
    queryFn: () => getCategories(params),
  })
}
