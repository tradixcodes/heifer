import {string} from "./moo.js";
import {say} from "cowsay";

const name = "Tradix";
console.log(
  say({
    text: string(name),
  })
);
