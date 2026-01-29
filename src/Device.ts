export class Device {
    protected name: string;
    protected poweredOn: boolean = false;

    constructor(name: string){
        this.name = name;
    }

    public powerOn(): void {
        this.poweredOn = true;
        this.log("powered on");
    }

    public powerOff(): void {
        this.poweredOn = false;
        this.log("powered off");
    }

    protected log(message: string): void {
        console.log(`[Device: ${this.name}] ${message}`);
    }
}