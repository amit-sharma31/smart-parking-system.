import json
import boto3

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('parking')

def lambda_handler(event, context):

    body = json.loads(event["body"])

    parking_id = body["parkingID"]

    response = table.get_item(
        Key={
            "parkingID": parking_id
        }
    )

    item = response["Item"]

    if item["AvailableSlots"] > 0:

        table.update_item(
            Key={
                "parkingID": parking_id
            },
            UpdateExpression="SET AvailableSlots = :s",
            ExpressionAttributeValues={
                ":s": item["AvailableSlots"] - 1
            }
        )

        return {
            "statusCode": 200,
            "headers": {
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json"
            },
            "body": json.dumps({
                "message": "Parking booked successfully"
            })
        }

    return {
        "statusCode": 400,
        "headers": {
            "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json"
        },
        "body": json.dumps({
            "message": "No Slots Available"
        })
    }
