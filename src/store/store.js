import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStoreProduct = create(
    persist(
        (set) => ({ 
            orders: [],


            addOrder: (order) =>
                set((state) => ({ orders: [...state.orders, { ...order, id: Date.now() }], })),



            removeOrders: (id) => {
                console.log("Suppression de l'order avec id:", id);
                set((state) => ({
                    orders: state.orders.filter((o) => o.id !== id),
                }));
            },


        }),
        {
            name: "local-storage",
        }
    ))
