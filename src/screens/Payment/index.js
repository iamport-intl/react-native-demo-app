import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
// import ChaiPay from 'chaipay';
// import ChaiPayScreen from 'chaipay/ChaiPayScreen';
import Checkout from 'chaipay-sdk';
//const client = require('chaipay')
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';
// Keys come from src/secrets.js, which is not committed.
// Create it with: cp src/secrets.example.js src/secrets.js
import { CHAIPAY_KEY, SECRET_KEY } from '../../secrets';

// TODO
  // 1. Add env variable which can have 3 values "dev","staging","prod" using this we should use the respective domain for API requests
  // "https://dev-api.chaipay.io" for dev
  // "https://staging-api.chaipay.io" for staging
  // "https://api.chaipay.io" for prod
  // default domain to be used is prod if env variable is not provided
  // 2. Add an option for the merchant to provide - text, color and style for the checkout button
  // 3. Add an option for the merchant to provide - text, color and style for the Close button in webview


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const deepLinkURL = "chaipay://checkout";

const Payment = ({ route }) => {
  const { price, method, channel, orderId } = route.params;
  console.log('route params : ',route.params);
  const [url, setUrl] = useState("");
  
  var payload = {
    "key": CHAIPAY_KEY,
    //navigation "navigation":navigation,
    "pmt_channel": channel,
    "pmt_method": method,
    "merchant_order_id": orderId,
    "amount": price,
    "currency": "VND",
    "signature_hash":"123",
    "billing_details": {
      "billing_name": "Test mark",
      "billing_email": "markweins@gmail.com",
      "billing_phone": "9998878788",
      "billing_address": {
        "city": "VND",
        "country_code": "VN",
        "locale": "en",
        "line_1": "address",
        "line_2": "address_2",
        "postal_code": "400202",
        "state": "Mah"
      }
    },
    "shipping_details": {
      "shipping_name": "xyz",
      "shipping_email": "xyz@gmail.com",
      "shipping_phone": "1234567890",
      "shipping_address": {
        "city": "abc",
        "country_code": "VN",
        "locale": "en",
        "line_1": "address_1",
        "line_2": "address_2",
        "postal_code": "400202",
        "state": "Mah"
      }
    },
    "order_details": [
      {
        "id": "knb",
        "name": "kim nguyen bao",
        "price": 1000,
        "quantity": 1
      }
    ],
    "success_url": "chaipay://",
    "failure_url": "chaipay://",
  };


const [ pageLoading, setPageLoading ] = useState(false);
    const [ orderDetails, setOrderDetails ] = useState(undefined);
    const [ domain, setDomain ] = useState("http://192.168.0.108:3000")
    const [ data, setData ] = useState(payload);

    useFocusEffect(
      React.useCallback(()=>{
        let newPayload = {...payload};
        newPayload["merchant_order_id"] = orderId;
        newPayload["pmt_channel"] = channel;
        newPayload["pmt_method"] = method;
        newPayload["amount"] = price;
        setData(newPayload)
        setOrderDetails(undefined);
      },[orderId])
    );

    const _afterCheckout = ( transactionDetails ) => {
        // console.warn("Error without persist ",nativeEvent);
        if(transactionDetails){
            if((typeof transactionDetails)=="object"){
                setOrderDetails(transactionDetails);
            }
            else if(transactionDetails == "Modal closed"){
                setOrderDetails(transactionDetails);
            }else{
                setOrderDetails(JSON.parse(transactionDetails))
            }
        }
    }
  
  if (!CHAIPAY_KEY || !SECRET_KEY) {
    const message = "CHAIPAY_KEY or SECRET_KEY is empty. Copy src/secrets.example.js to src/secrets.js and fill in a test merchant's keys.";
    console.error(message);
    return (
      <View style={styles.container}>
        <Text>{message}</Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{flex:1, marginBottom:100}}
    >
      <Text>{JSON.stringify(orderDetails)}</Text>
      {/* <Button onPress={_fetchHash}
        title="Fetch Hash"
      /> */}
      <Checkout 
        chaipayKey={data["key"]}
        merchantOrderId={data["merchant_order_id"]}
        amount={data["amount"]}
        currency={data["currency"]}
        // fetchHashUrl={domain+"/getHash"}
        secretKey={SECRET_KEY}
        shippingAddress={data["shipping_details"]}
        billingAddress={data["billing_details"]}
        orderDetails={data["order_details"]}

        paymentChannel={channel}
        paymentMethod={method}
        callbackFunction={_afterCheckout}
        failureUrl = {deepLinkURL}
        successUrl = {deepLinkURL}
        redirectUrl = {deepLinkURL}
      />
    </ScrollView>
    // <ChaiPayScreen paymentChannel={channel} url={url} amount={price} />
  );
};

export default Payment;