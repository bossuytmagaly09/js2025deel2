export class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    getLabel() {
        // Let op: sluitende haakje en "jaar" inbegrepen
        return `${this.name} (${this.age} jaar)`;
    }
}
