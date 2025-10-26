document.addEventListener('DOMContentLoaded', () => {
    const payBtn = document.getElementById('payBtn');

    payBtn.addEventListener('click', async () => {
        try {
            const res = await fetch('http://localhost:4107/payments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer 88896b6a-084b59a9-4bcb8828-f8db6b2a'
                },
                body: JSON.stringify({
                    orderId: '68fb6580b31339f0245477cd',
                    userId: '68fb30652d314addf13026a2',
                    amount: 425,
                    currency: 'INR',
                    receipt: 'blah blah',
                    notes: 'first demo payment'
                })
            });

            const response = await res.json();
            console.log("Full backend response:", response);

            // ✅ Access nested data correctly
            const data = response.data;

            if (!data || !data.key_id || !data.razorpayOrderId) {
                console.error("Missing Razorpay details in response:", data);
                alert("Error: Missing Razorpay order details from server.");
                return;
            }

            const options = {
                key: data.key_id,
                amount: data.amount,
                currency: data.currency,
                name: 'Demo Payment',
                description: 'Test Transaction',
                order_id: data.razorpayOrderId,
                handler: function (response) {
                    alert("✅ Payment successful!\nPayment ID: " + response.razorpay_payment_id);
                    console.log("Payment success:", response);
                },
                prefill: {
                    name: "Test User",
                    email: "test@example.com",
                    contact: "9064004985"
                },
                theme: { color: "#3399cc" }
            };

            console.log("Launching Razorpay popup with options:", options);

            const rzp1 = new Razorpay(options);
            rzp1.open();

        } catch (err) {
            console.error("Error during payment initialization:", err);
            alert("Something went wrong while starting the payment.");
        }
    });
});
