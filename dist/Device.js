export class Device {
    constructor(name) {
        this.poweredOn = false;
        this.name = name;
    }
    powerOn() {
        this.poweredOn = true;
        this.log("powered on");
    }
    powerOff() {
        this.poweredOn = false;
        this.log("powered off");
    }
    log(message) {
        console.log(`[Device: ${this.name}] ${message}`);
    }
}
//# sourceMappingURL=Device.js.map