const express = require("express");
const { read_file, write_file } = require("./fs/file-system");
require("dotenv").config();
const cors = require("cors");
const uuid = require("uuid");

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

// GET
app.get("/get_all_products", (req, res) => {
  const products = read_file("products.json");
  res.status(200).json(products);
});

// POST
app.post("/add_product", (req, res) => {
  const { title, quantity } = req.body;

  const products = read_file("products.json");

  products.push({
    id: uuid.v4(),
    title,
    quantity,
  });

  write_file("products.json", products);

  res.status(201).json({
    message: "Added new product",
  });
});

// GET ONE
app.get("/get_one_product/:id", (req, res) => {
  const { id } = req.params;

  const products = read_file("products.json");

  const foundedProduct = products.find((item) => item.id === id);

  if (!foundedProduct) {
    return res.status(404).json({
      message: "Product not found",
    });
  }
  res.status(200).json(foundedProduct);
});

// PATCH
app.patch("/update_product/:id", (req, res) => {
  const { id } = req.params;
  const { title, quantity } = req.body;
  const products = read_file("products.json");

  const foundedProduct = products.find((item) => item.id === id);

  if (!foundedProduct) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  products.forEach((item) => {
    if (item.id === id) {
      item.title = title ? title : item.title;
      item.quantity = quantity ? quantity : item.quantity;
    }
  });
  write_file("products.json", products);

  res.status(200).json({
    message: "Product updated",
  });
});

// DELETE
app.delete("/delete_product/:id", (req, res) => {
  const { id } = req.params;
  const products = read_file("products.json");

  const foundedProduct = products.find((item) => item.id === id);

  if (!foundedProduct) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  products.forEach((item, idx) => {
    if (item.id === id) {
      products.splice(idx, 1);
    }
  });
  write_file("products.json", products);
  res.status(200).json({
    message: "Product deleted",
  });
});

// GET
app.get("/get_all_cars", (req, res) => {
  const cars = read_file("cars.json");
  res.status(200).json(cars);
});

// POST
app.post("/add_car", (req, res) => {
  const { name, price } = req.body;

  const cars = read_file("cars.json");

  cars.push({
    id: uuid.v4(),
    name,
    price,
  });

  write_file("cars.json", cars);

  res.status(201).json({
    message: "Added new car",
  });
});

// GET ONE
app.get("/get_one_car/:id", (req, res) => {
  const { id } = req.params;

  const cars = read_file("cars.json");

  const foundedCar = cars.find((item) => item.id === id);

  if (!foundedCar) {
    return res.status(404).json({
      message: "Car not found",
    });
  }
  res.status(200).json(foundedCar);
});

// PATCH
app.patch("/update_car/:id", (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;
  const cars = read_file("cars.json");

  const foundedCar = cars.find((item) => item.id === id);

  if (!foundedCar) {
    return res.status(404).json({
      message: "Car not found",
    });
  }

  cars.forEach((item) => {
    if (item.id === id) {
      item.name = name ? name : item.name;
      item.price = price ? price : item.price;
    }
  });
  write_file("cars.json", cars);

  res.status(200).json({
    message: "Car updated",
  });
});

// DELETE
app.delete("/delete_car/:id", (req, res) => {
  const { id } = req.params;
  const cars = read_file("cars.json");

  const foundedCar = cars.find((item) => item.id === id);

  if (!foundedCar) {
    return res.status(404).json({
      message: "Car not found",
    });
  }

  cars.forEach((item, idx) => {
    if (item.id === id) {
      cars.splice(idx, 1);
    }
  });
  write_file("cars.json", cars);
  res.status(200).json({
    message: "Car deleted",
  });
});

//Student
// GET
app.get("/get_all_students", (req, res) => {
  const students = read_file("students.json");
  res.status(200).json(students);
});

// POST
app.post("/add_car", (req, res) => {
  const { name, age } = req.body;

  const students = read_file("students.json");

  students.push({
    id: uuid.v4(),
    name,
    age,
  });

  write_file("students.json", students);

  res.status(201).json({
    message: "Added new student",
  });
});

// GET ONE
app.get("/get_one_student/:id", (req, res) => {
  const { id } = req.params;

  const students = read_file("students.json");

  const foundedStudent = students.find((item) => item.id === id);

  if (!foundedStudent) {
    return res.status(404).json({
      message: "Student not found",
    });
  }
  res.status(200).json(foundedStudent);
});

// PATCH
app.patch("/update_student/:id", (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body;
  const students = read_file("students.json");

  const foundedStudent = students.find((item) => item.id === id);

  if (!foundedStudent) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  students.forEach((item) => {
    if (item.id === id) {
      item.name = name ? name : item.name;
      item.age = age ? age : item.age;
    }
  });
  write_file("students.json", students);

  res.status(200).json({
    message: "Student updated",
  });
});

// DELETE
app.delete("/delete_student/:id", (req, res) => {
  const { id } = req.params;
  const students = read_file("students.json");

  const foundedStudent = students.find((item) => item.id === id);

  if (!foundedStudent) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  students.forEach((item, idx) => {
    if (item.id === id) {
      cars.splice(idx, 1);
    }
  });
  write_file("students.json", students);
  res.status(200).json({
    message: "Student deleted",
  });
});


//Flowers
// GET
app.get("/get_all_flowers", (req, res) => {
  const flowers = read_file("flowers.json");
  res.status(200).json(flowers);
});

// POST
app.post("/add_teacher", (req, res) => {
  const { name, price } = req.body;

  const flowers = read_file("flowers.json");

  flowers.push({
    id: uuid.v4(),
    name,
    price,
  });

  write_file("flowers.json", flowers);

  res.status(201).json({
    message: "Added new flower",
  });
});

// GET ONE
app.get("/get_one_flower/:id", (req, res) => {
  const { id } = req.params;

  const flowers = read_file("flowers.json");

  const foundedflower = flowers.find((item) => item.id === id);

  if (!foundedflower) {
    return res.status(404).json({
      message: "flower not found",
    });
  }
  res.status(200).json(foundedflower);
});

// PATCH
app.patch("/update_flower/:id", (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;
  const flowers = read_file("flowers.json");

  const foundedflower = flowers.find((item) => item.id === id);

  if (!foundedflower) {
    return res.status(404).json({
      message: "flower not found",
    });
  }

  flowers.forEach((item) => {
    if (item.id === id) {
      item.name = name ? name : item.name;
      item.price = price ? price : item.price;
    }
  });
  write_file("flowers.json", flowers);

  res.status(200).json({
    message: "flower updated",
  });
});

// DELETE
app.delete("/delete_flower/:id", (req, res) => {
  const { id } = req.params;
  const flowers = read_file("flowers.json");

  const foundedflower = flowers.find((item) => item.id === id);

  if (!foundedflower) {
    return res.status(404).json({
      message: "flower not found",
    });
  }

  flowers.forEach((item, idx) => {
    if (item.id === id) {
      flowers.splice(idx, 1);
    }
  });
  write_file("flowers.json", flowers);
  res.status(200).json({
    message: "flower deleted",
  });
});


// Teachers
// GET
app.get("/get_all_teachers", (req, res) => {
  const teachers = read_file("teachers.json");
  res.status(200).json(teachers);
});

// POST
app.post("/add_teacher", (req, res) => {
  const { name, age } = req.body;

  const teachers = read_file("teachers.json");

  teachers.push({
    id: uuid.v4(),
    name,
    age,
  });

  write_file("teachers.json", teachers);

  res.status(201).json({
    message: "Added new teacher",
  });
});

// GET ONE
app.get("/get_one_teacher/:id", (req, res) => {
  const { id } = req.params;

  const teachers = read_file("teachers.json");

  const foundedteacher = teachers.find((item) => item.id === id);

  if (!foundedteacher) {
    return res.status(404).json({
      message: "teachers not found",
    });
  }
  res.status(200).json(foundedteacher);
});

// PATCH
app.patch("/update_teacher/:id", (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body;
  const teachers = read_file("teachers.json");

  const foundedteacher = teachers.find((item) => item.id === id);

  if (!foundedteacher) {
    return res.status(404).json({
      message: "teacher not found",
    });
  }

  teachers.forEach((item) => {
    if (item.id === id) {
      item.name = name ? name : item.name;
      item.age = age ? age : item.age;
    }
  });
  write_file("teachers.json", teachers);

  res.status(200).json({
    message: "teacher updated",
  });
});

// DELETE
app.delete("/delete_teachers/:id", (req, res) => {
  const { id } = req.params;
  const teachers = read_file("teachers.json");

  const foundedteacher = teachers.find((item) => item.id === id);

  if (!foundedteacher) {
    return res.status(404).json({
      message: "teachers not found",
    });
  }

  teachers.forEach((item, idx) => {
    if (item.id === id) {
      teachers.splice(idx, 1);
    }
  });
  write_file("teachers.json", teachers);
  res.status(200).json({
    message: "teacher deleted",
  });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
