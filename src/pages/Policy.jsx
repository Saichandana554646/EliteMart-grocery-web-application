import { useParams } from "react-router-dom";
import NotFound from "./NotFound";

const DOCS = {
  terms: ["Terms & Conditions", "EliteMart is an academic demo. Products, prices, delivery times and payments shown here are simulated and no real orders are fulfilled."],
  privacy: ["Privacy Policy", "This demo stores your cart, wishlist, addresses and demo account only in your own browser (LocalStorage). Nothing is sent to a server."],
  refund: ["Refund Policy", "Because no real payment is taken in this demo, no refunds are processed. In a live store this page would describe return windows and refund timelines."],
};
export default function Policy() {
  const doc = DOCS[useParams().type];
  if (!doc) return <NotFound />;
  return <article className="policy"><h1>{doc[0]}</h1><p>{doc[1]}</p></article>;
}
