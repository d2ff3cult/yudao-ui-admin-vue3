<template>
  <ContentWrap>
    <el-form :model="queryParams" inline label-width="82px">
      <el-form-item label="订单号" prop="orderNo">
        <el-input
          v-model="queryParams.orderNo"
          class="!w-240px"
          clearable
          placeholder="请输入订单号"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
          v-model="queryParams.customerName"
          class="!w-240px"
          clearable
          placeholder="请输入客户名称"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="订单状态" prop="status">
        <el-select
          v-model="queryParams.status"
          class="!w-240px"
          clearable
          placeholder="请选择订单状态"
        >
          <el-option
            v-for="dict in getIntDictOptions(DICT_TYPE.TRADE_ORDER_STATUS)"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleQuery" v-hasPermi="['ai-order:order:query']">搜索</el-button>
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="success" plain @click="handleExport" v-hasPermi="['ai-order:order:export']">导出</el-button>
      </el-form-item>
    </el-form>
  </ContentWrap>

  <ContentWrap>
    <el-table v-loading="loading" :data="list">
      <el-table-column label="ID" prop="id" width="120" />
      <el-table-column label="订单号" prop="orderNo" min-width="180" />
      <el-table-column label="客户名称" prop="customerName" min-width="180" />
      <el-table-column label="订单状态" prop="status">
        <template #default="scope">
          <dict-tag :type="DICT_TYPE.TRADE_ORDER_STATUS" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="创建时间" prop="createTime" min-width="180" />
    </el-table>
    <Pagination
      :total="total"
      v-model:page="queryParams.pageNo"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </ContentWrap>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { DICT_TYPE, getIntDictOptions } from '@/utils/dict'
import { getOrderListPage, type OrderListVO } from '@/api/ai-order/order'

defineOptions({ name: 'AiOrderList' })

const loading = ref(false)
const list = ref<OrderListVO[]>([])
const total = ref(0)
const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  orderNo: undefined as string | undefined,
  customerName: undefined as string | undefined,
  status: undefined as string | number | undefined
})

const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

const resetQuery = () => {
  queryParams.pageNo = 1
  queryParams.orderNo = undefined
  queryParams.customerName = undefined
  queryParams.status = undefined
  getList()
}

const handleExport = () => {
  ElMessage.info('订单列表页面待补充导出逻辑')
}

const getList = async () => {
  loading.value = true
  try {
    const data = await getOrderListPage(queryParams)
    list.value = data.list ?? []
    total.value = data.total ?? 0
  } catch (error) {
    ElMessage.error('订单列表加载失败')
    throw error
  } finally {
    loading.value = false
  }
}

getList()
</script>

