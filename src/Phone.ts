import { Device } from "./Device";

export class Phone extends Device {
    private phoneNumber: string;

    constructor(name: string, phoneNumber: string) {
        super(name);
        this.phoneNumber = phoneNumber;
    }

    public call(): void {
        if(!this.poweredOn){
            console.log("cannot make a call, phone is off");
            return;
        }

        this.log(`calling from ${this.phoneNumber}`);
    }
}