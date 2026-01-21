const exp = require("express");
const app = exp();
const path = require("path");
const userRouter = require("./routers/user.js");
const adminRouter = require("./routers/admin");
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

app.set("view engine", "ejs");
app.get("view engine");
// app.set("views",path.join(__dirname,"view"))

app.use("/nmodule", exp.static(path.join(__dirname, "node_modules")));
app.use("/public", exp.static(path.join(__dirname, "public")));

app.use(adminRouter);
app.use(userRouter);

app.listen(3000, () => {
  console.log("port 3000");
});
