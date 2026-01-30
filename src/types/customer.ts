export type Status = 'Open' | 'Paid' | 'Due' | 'Inactive'


export interface Customer {
id: string
name: string
description: string
status: Status
rate: number
balance: number
deposit: number
}