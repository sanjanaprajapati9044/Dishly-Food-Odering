import React, { useContext, useEffect, useState } from "react";
import { StoreContext } from "../context/StoreContext";
import axios from "axios";
import { toast } from "react-toastify";
const Order = () => {
  const { url, token , currency} = useContext(StoreContext);
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await axios.post(
        url + "/api/order/userOrders",
        {},
        { headers: { token } },
      );
      console.log(response.data.data);
      setOrders(response.data.data);
    } catch (error) {
      console.log(error.message);
      toast.error(error.message);
    }
  };
  console.log(orders);
  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);
  return (
    <>
      <div className="px-10 py-6">
        <h2 className="font-bold text-2xl mb-6">My Orders</h2>
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="grid grid-row-1 grid-cols-[3fr_1fr_1fr_1fr_1fr_1fr] items-center gap-4 text-sm px-4 py-3 border border-amber-600/40 text-gray-700"
             >
              <div  className="flex flex-wrap items-center gap-4">
              {order.items.map((item, index) => (
                <div>
                  <img
                    className="w-10"
                    src={url + "/images/" + item.image}
                    alt=""
                  />
                  <p>
                    {index === order.items.length - 1
                      ? `${item.name} x ${item.quantity}`
                      : `${item.name} x ${item.quantity}, `}
                  </p>
                </div>
              ))}
              </div>
              <p>
                {currency}
                {order.amount}.00
              </p>
              <p>Items: {order.items.length}</p>
              <p className="flex items-center gap-2">
                <span className="text-amber-600">&#x25cf;</span>
                <b className="font-medium">{order.status}</b>
              </p>
              <button
                onClick={fetchOrders}
                className="py-2 px-3 border border-amber-600/40 active:text-white active:bg-amber-600 rounded text-amber-600 text-sm cursor-pointer"
              >
                Track Order
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Order;
