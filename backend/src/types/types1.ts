export interface MyProfile {
    name?: string;
    age?: number;
    email?: string;
    address?: {
        street: string;
        city: string;
        country: string;
    };
    hobbies?: string[] ;
}

const myProfile: MyProfile = {
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com",
    address: {
        street: "123 Main St",
        city: "Anytown",
        country: "USA"
    },
    hobbies: ["reading", "swimming", "coding"]
}

for (const hobby of myProfile.hobbies || []) {
    console.log(`Hobby: ${hobby}`);
}