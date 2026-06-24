import { CheckoutData } from './CheckoutData';
import { UserCredentials } from './UserCredentials';

export interface TestData {
    users: {
        standard: UserCredentials;
        problemUser: UserCredentials;
        locked: UserCredentials;
    };

    buyers: {
        buyerOne: CheckoutData;
        buyerTwo: CheckoutData;
    };

    products: {
        firstProduct: string;
        secondProduct: string;
    };

    expectedMessages: {
        inventoryTitle: string;
        purchaseConfirmation: string;
        lockedUser: string;
    };
}