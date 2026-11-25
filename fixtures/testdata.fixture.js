const{test: base} = require('@playwright/test');

exports.test = base.extend({
    testDataForOrder: {
        "userName": "rkshetty1@gmail.com",
        "password": "Iamking@000",
        "productName": "iphone 13 pro"
    }
})