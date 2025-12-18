import mongoose from "mongoose";
import Plant from "./Models/PlantModel.js";

mongoose.connect("mongodb+srv://admin:admin@greenspacecluster.mco62tn.mongodb.net/GreenSpaceDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const plants = [
  {
    name: "Monstera Deliciosa",
    type: "Tropical",
    price: 11.5,
    inStock: true,
    imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Fiddle Leaf Fig",
    type: "Indoor",
    price: 15,
    inStock: true,
    imageUrl: "https://cdn.pixabay.com/photo/2017/08/06/00/34/fiddle-leaf-fig-2589807_960_720.jpg"
  },
  {
    name: "Snake Plant",
    type: "Succulent",
    price: 8.5,
    inStock: true,
    imageUrl: "https://images.unsplash.com/photo-1584302170660-417ed7cb87e6?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Peace Lily",
    type: "Flowering",
    price: 9,
    inStock: true,
    imageUrl: "https://cdn.pixabay.com/photo/2016/11/29/06/20/peace-lily-1867723_960_720.jpg"
  },
  {
    name: "ZZ Plant",
    type: "Indoor",
    price: 12,
    inStock: true,
    imageUrl: "https://images.unsplash.com/photo-1589980043833-4297b0b3142b?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Aloe Vera",
    type: "Succulent",
    price: 6.5,
    inStock: true,
    imageUrl: "https://images.unsplash.com/photo-1608048042221-b4a9ce4e6a02?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Rubber Plant",
    type: "Indoor",
    price: 14,
    inStock: true,
    imageUrl: "https://images.unsplash.com/photo-1612197514913-9b6d2529281f?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Pothos",
    type: "Indoor",
    price: 7.5,
    inStock: true,
    imageUrl: "https://images.unsplash.com/photo-1592132708628-1dbfb4cd9e47?auto=format&fit=crop&w=500&q=60"
  },
];

const seedPlants = async () => {
  try {
    await Plant.deleteMany(); // يحذف كل البيانات القديمة
    await Plant.insertMany(plants); // يضيف البيانات الجديدة
    console.log("Plants seeded successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedPlants();
