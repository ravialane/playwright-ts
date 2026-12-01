Feature: Ecommerece validations

  @Regression
  Scenario: Ecommerce Login
    Given Login into E-commerce application with "rkshetty1@gmail.com" and "Iamking@000"
    When Add "iphone 13 pro" to cart
    Then Validate product "iphone 13 pro" is displayed in cart
    When Enter valid details and place order
    Then Validate order details in order history page
