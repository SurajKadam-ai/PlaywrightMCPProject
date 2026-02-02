TC_LOGIN_001 – Valid Login

Application URL:
https://rahulshettyacademy.com/client/#/auth/login

Test Data:
Email: surajkadam@gmail.com
Password: Practice@123

Steps:
Launch the application URL
Enter email in Email field
Enter password in Password field
Click on Login button

Expected Result:
User should login successfully
User should be redirected to Dashboard (Products page)
Logout button should be visible

TC_CART_001 – Add Product to Cart

Precondition: User is logged in
Test Data:
Product Name: ZARA COAT 3

Steps:
Search for product ZARA COAT 3
Click Add to Cart button for the product
Click on Cart icon

Expected Result:
Product ZARA COAT 3 should be visible in the cart

TC_ORDER_001 – Place Order Successfully

Precondition: Product exists in cart

Steps:
Click Checkout
Select country India
Select first matching country suggestion
Click Place Order

Expected Result:
Order confirmation message should be displayed
Order ID should be generated

TC_ORDER_002 – Verify Order in Order History

Precondition: Order is placed successfully

Steps:
Navigate to Orders page
Search for the recently placed order

Expected Result:
Order should be listed in order history