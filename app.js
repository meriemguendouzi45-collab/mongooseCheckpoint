require("dotenv").config();
const connectDB = require("./config/db");
const Person = require("./models/Person");

const main = async () => {
  await connectDB();

  // Create and Save a Record
  const createPerson = async () => {
    const person = new Person({
      name: "Alice",
      age: 25,
      favoriteFoods: ["pizza", "pasta"]
    });

    await person.save();
    console.log("Person saved ✅", person);
    return person;
  };

  //creat many records 
  const createManyPeople = async () => {
    const arrayOfPeople = [
      { name: "Bob", age: 30, favoriteFoods: ["burrito", "salad"] },
      { name: "Charlie", age: 35, favoriteFoods: ["burrito", "burger"] },
      { name: "Mary", age: 22, favoriteFoods: ["pizza"] }
    ];

    const people = await Person.create(arrayOfPeople);
    console.log("Many people created ✅");
    return people;
  };

  // Find all people with a given name
  const findPeopleByName = async (name) => {
    const people = await Person.find({ name });
    console.log(`People named ${name}:`, people);
    return people;
  };

  // Find one person by favorite food
  const findOneByFood = async (food) => {
    const person = await Person.findOne({ favoriteFoods: food });
    console.log(`One person who likes ${food}:`, person);
    return person;
  };

  // Find by ID
  const findPersonById = async (id) => {
    const person = await Person.findById(id);
    console.log("Person found by ID:", person);
    return person;
  };

  //Classic Update: Find, Edit, Save
  const classicUpdate = async (personId) => {
    const person = await Person.findById(personId);
    if (!person) return;
    person.favoriteFoods.push("hamburger");
    await person.save();
    console.log("Person updated (classic) ✅", person);
    return person;
  };

  // 7️⃣ Update using findOneAndUpdate
  const updateAgeByName = async (personName) => {
    const updated = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true } // return updated document
    );
    console.log("Person updated with findOneAndUpdate ✅", updated);
    return updated;
  };

  // 8️⃣ Delete one document by ID
  const deletePersonById = async (personId) => {
    const deleted = await Person.findByIdAndDelete(personId);
    console.log("Deleted person by ID ✅", deleted);
    return deleted;
  };

  // 9️⃣ Delete many documents by name
  const deleteManyMary = async () => {
    const result = await Person.deleteMany({ name: "Mary" });
    console.log("Deleted all Mary:", result);
    return result;
  };

  // 🔟 Chain search query helpers
  const chainSearch = async () => {
    const results = await Person.find({ favoriteFoods: "burrito" })
      .sort({ name: 1 })   // sort by name
      .limit(2)            // limit to 2
      .select("-age")      // hide age
      .exec();
    console.log("Chain search results ✅", results);
    return results;
  };

  // Run all functions
  
  const alice = await createPerson();
  await createManyPeople();
  await findPeopleByName("Bob");
  await findOneByFood("burrito");
  await findPersonById(alice._id);
  await classicUpdate(alice._id);
  await updateAgeByName("Charlie");
  await deletePersonById(alice._id);
  await deleteManyMary();
  await chainSearch();

  console.log("All operations completed ✅");
};

main();