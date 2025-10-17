import React from 'react'
import { OrderForm } from '../components/OrderForm'
import { useStoreProduct} from '../store/store'


export const OverviewPage = () => {
    const { addOrder } = useStoreProduct()
    return (
        <OrderForm addOrder={addOrder} />
    )
}
