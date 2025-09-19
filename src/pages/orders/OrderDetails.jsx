import React from "react";

const OrderDetails = ({ order, onBack }) => {
  if (!order || !order.items) {
    return (
      <div className="p-4">
        <p className="text-gray-500">No order details available.</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white shadow-md rounded-xl">
      <h2 className="text-xl font-semibold mb-4">Order Details</h2>

      <div className="space-y-3">
        {order.items.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg shadow-sm"
          >
            <div className="flex items-center gap-3">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-14 h-14 object-cover rounded-lg border"
              />
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-600">
                  Qty: {item.cartQuantity}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-700">₹{item.price}</p>
              <p className="font-semibold">
                ₹{item.price * item.cartQuantity}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-right font-bold text-lg">
        Grand Total: ₹{order.grandTotal}
      </div>
    </div>
  );
};

export default OrderDetails;
