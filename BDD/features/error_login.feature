Feature: Ecommerece validations

  @Validation
  Scenario Outline: Ecommerce Login Error cases
    Given Login into E-commerce2 application with "<username>" and "<password>"
    Then Validate login error message

    Examples:
        | username | password   |
        | hello@123.com  | pass    |
        | abc@123.com  | pass    |
    
