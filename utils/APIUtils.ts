import { type APIRequestContext } from "@playwright/test";

export type LoginPayload = {
    userEmail: string;
    userPassword: string;
}

export type LoginResponse = {
    token? : string;
}

export interface order{
    country: string;
    productOrderedId: string;
}

export interface OrdersPayload {
    orders: order[];
}

export type PlaceOrderResult = {
    token: string;
    orderId: string;
}

export type CreateOrderResponse = {
    orders?: string[];
}

export class APIUtils{

    apiContext: APIRequestContext;
    loginPayload: LoginPayload;
    constructor(apiContext: APIRequestContext, loginPayload: LoginPayload){
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken(): Promise<string>{
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {data : this.loginPayload}
            );
            const loginResponseJson = (await loginResponse.json()) as LoginResponse ;
            const token = loginResponseJson.token ?? "";
            console.log(token);
        return token;
    }
    
    async placeOrder(orderPayload: any): Promise<PlaceOrderResult>{
        const token = await this.getToken();
        const placeOrderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {   data: orderPayload,
                headers: {'Authorization': token, 
                    'Content-Type': 'application/json'}
            }
        );
        const placeOrderResponseJson = (await placeOrderResponse.json()) as CreateOrderResponse;
        console.log(placeOrderResponseJson);
        const orderId = await placeOrderResponseJson.orders?.[0] ?? "";
        return {token, orderId};
    }
}
