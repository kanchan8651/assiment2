require("dotenv").config();
const express = require("express");
const api = require("./config/prisma");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

app.get("/", async (req, res) => {
  try {
    const totalUsers = await api.user.count();
    return res.send({ message: `Total users hai: ${totalUsers}` });
  } catch (err) {
    return res.status(500).send({
      error: "Bhaiya error aa gya hai dhek lo apna",
      details: err.message,
    });
  }
});

app.post("/signup", async (req, res) => {
  console.log(req.body);
  const { name, email, phone, password, profile_img , addhar_card } = req.body;
  if (!name || !email || !password || !addhar_card) {
    return res
      .status(400)
      .send("Bhai Email, password, name teeno bhejo askati insaan");
  }

  const kyauserhaiphelese = await api.user.findUnique({
    where: {
      email: email,
    },
  });

  if (kyauserhaiphelese) {
    return res.send("phele se signup hai");
  }

  const passHash = bcrypt.hashSync(password, 10);

  const user = await api.user.create({
    data: {
      name: name,
      email: email,
      password: passHash,
      phone: phone,
      profile_img: profile_img,
    },
  });
  return res.send({
    message: "ho gya singup aapka khus rho kya yaad rakhoge tum v",
    data: user,
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log(
    `Server suru ho gyua hai port http://localhost:${process.env.PORT || 3000}`,
  );
});
