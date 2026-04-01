class HashMap {
    // loadfactor
    // capacity

    constructor() {

        this.loadFactor = 0.75
        this.capacity = 16
        this.buckets = new Array(this.capacity)
    }
    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % 16;

            return hashCode;
        }
    }
    // warning the above hash functions works only for numbers as input

    set(key, value) {
        let index = this.hash(key);
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }
        if(this.buckets[index]){
            this.buckets[index][key] = value;
        }
        this.buckets[index] = {[key] : value};
    }

    get(key) {
        let index = this.hash(key)
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }
        if (this.buckets[index]) {
            return this.buckets[index].key;
        }
        return null;
    }

    has(key) {
        let index = this.hash(key);
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }
        if (this.buckets[index]) {
            return true;
        }
        return false;
    }

    remove(key) {
        let index = this.hash(key)
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }
        if(this.buckets[index]){
            this.buckets.splice(index,1)
            return true;
        }
        return false;
    }
    length(){
        let sum = 0
        for(let i = 0; i < this.buckets.length; i++){
            if(this.buckets[i]){
                sum += 1;
            }
        }
        return sum
    }

    clear(){
        for(let i = 0; i < this.buckets.length; i++){
            if(this.buckets[i]){
                delete this.buckets[i];
            }
        }
    }

    keys(){
        let items = []
        for(let obj of this.buckets){
            if(obj){
                items.push(...Object.keys(obj))
            }
        }
        return items;
    }

    values(){
        let items = [];
        for(let obj of this.buckets){
            if(obj){
                items.push(...Object.values(obj))
            }
        }
    }
    entries(){
        let stuff = [];
        for(let obj of this.buckets){
            if(obj){
                stuff.push(...Object.entries(obj))
            }
        }
        return stuff;
    }
}

export {HashMap}