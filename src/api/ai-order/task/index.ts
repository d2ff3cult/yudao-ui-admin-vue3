import request from '@/config/axios'

export interface OrderTaskVO {
  id: number
  orderNo: string | number | null
  customerName: string | number | null
  status: string | number
  createTime: string
}

export interface OrderTaskPageReqVO {
  pageNo: number
  pageSize: number
  orderNo?: string
  customerName?: string
  status?: string | number
}

export const getOrderTaskPage = async (params: OrderTaskPageReqVO) => {
  return await request.get({
    url: '/ai-order/task/page',
    params
  })
}

