"use strict";
function typedObject(schema) {
    return new Proxy({}, {
        set(target, prop, val) {
            if (!(prop in schema)) {
                throw new Error(`No such property in object: ${prop}`);
            }
            if (typeof val !== schema[prop]) {
                throw new Error(`Expected ${schema[prop]} for ${prop}, but got ${typeof val}`);
            }
            target[prop] = val;
            return true;
        }
    });
}
const user = typedObject({
    name: "string",
    age: "number",
});
user.name = "Ivan";
user.age = 20;
user.age = "20";
