import {test as base} from '@playwright/test';

export type OrderTestData = {
    userName: string;
    password: string;
    productName: string;
}

type TestDataForOrder = {
    testDataForOrder: OrderTestData;
}


export const test = base.extend<TestDataForOrder>({
    testDataForOrder: {
        "userName": "rkshetty1@gmail.com",
        "password": "Iamking@000",
        "productName": "iphone 13 pro"
    }
})