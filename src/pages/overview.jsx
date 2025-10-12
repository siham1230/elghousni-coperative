import React from 'react'
import { OrderForm } from '../components/OrderForm'

export const OverviewPage = ({ addOrder }) => {
    return (
        <OrderForm addOrder={addOrder} />
    )
}