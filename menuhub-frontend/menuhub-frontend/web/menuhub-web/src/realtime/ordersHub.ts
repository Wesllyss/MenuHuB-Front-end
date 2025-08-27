import * as signalR from '@microsoft/signalr'

let connection: signalR.HubConnection | null = null

export function connectOrdersHub(restaurantId: number, onOrder: (o: any) => void, onStatus: (s: any) => void) {
  connection = new signalR.HubConnectionBuilder()
    .withUrl('http://localhost:5000/hubs/orders')
    .withAutomaticReconnect()
    .build()

  connection.on('orderCreated', onOrder)
  connection.on('orderStatusChanged', onStatus)

  connection.start().then(() => {
    connection!.invoke('JoinRestaurantGroup', restaurantId)
  })
}

export function disconnectOrdersHub() {
  connection?.stop()
}
