Backend APIS

checkout_details:
status : [
ORDER_INITIATED
PAYMENT_INITIATED
PAYMENT_FAILED
PAYMENT_SUCCESS
ORDER_PENDING
ORDER_ACCEPTED
ORDER_REJECTED
PAYMENT_REFUNDED
ORDER_DELIVERED
]
workerAssigned : true / false
vendorPaymentStatus : [
PAYMENT_NOT_INITIATED
PAYMENT_COMPLETED
]

transaction_history :
refund_status : [
INITIATED
IN_PROGRESS
SUCCESS
]
transaction_status : [
PAYMENT_PENDING
PAYMENT_COMPLETED
]

vendor_worker_assignment :
order_status : [
PARTNER_ASSIGNED
]

scheduled_details :
vendorStatus : [
PENDING
ACCEPTED
REJECTED
]

If the flag of PHONE_PE_SYNTHETIC_TEST_INTERNAL is marked as true transaction is fixed with 1 INR. This is a hack for only internal testing. Please do not overuse this otherwise the GST return will be impacted
