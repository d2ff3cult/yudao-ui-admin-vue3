import request from '@/config/axios'

export interface OrderListVO {
  id: number
  orderNo: string | number | null
  customerName: string | number | null
  status: string | number
  createTime: string
}

export interface OrderListPageReqVO {
  pageNo: number
  pageSize: number
  orderNo?: string
  customerName?: string
  status?: string | number
}

export const getOrderListPage = async (params: OrderListPageReqVO) => {
  return await request.get({
    url: '/ai-order/order/page',
    params
  })
}

