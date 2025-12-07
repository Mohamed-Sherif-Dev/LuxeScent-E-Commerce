// import { useState } from "react";
// import { supabase } from "../supabase/supabaseClient";
// import { useNavigate } from "react-router-dom";

// const AddProduct = () => {
//   const navigate = useNavigate();

//   const [product, setProduct] = useState({
//     title: "",
//     price: "",
//     category: "",
//     collection: "",
//     description: "",
//   });

//   const [imageFile, setImageFile] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Upload image to Supabase Storage
//   const uploadImage = async () => {
//     if (!imageFile) return null;

//     const fileName = `product-${Date.now()}-${imageFile.name}`;

//     const { data, error } = await supabase.storage
//       .from("products")   // ← لازم البكت اسمه كده
//       .upload(fileName, imageFile);

//     if (error) {
//       console.log("❌ Upload Error:", error.message);
//       return null;
//     }

//     const url = supabase.storage
//       .from("products")
//       .getPublicUrl(fileName).data.publicUrl;

//     return url;
//   };

//   // Submit new product
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     // Upload image
//     const imageUrl = await uploadImage();

//     // INSERT product
//     const { error } = await supabase.from("products").insert({
//       title: product.title,
//       price: product.price,
//       category: product.category,
//       collection: product.collection,
//       description: product.description,
//       image: imageUrl, // important
//     });

//     if (error) {
//       console.log("❌ INSERT ERROR:", error.message);
//       setLoading(false);
//       return;
//     }

//     navigate("/dashboard/products");
//   };

//   return (
//     <div className="text-white p-6">
//       <h1 className="text-3xl font-bold mb-6">Add Product</h1>

//       <form
//         onSubmit={handleSubmit}
//         className="space-y-5 bg-white/10 p-6 rounded-xl border border-white/20 max-w-lg"
//       >
//         <input
//           type="text"
//           placeholder="Title"
//           className="w-full p-3 rounded bg-black/40"
//           value={product.title}
//           onChange={(e) =>
//             setProduct({ ...product, title: e.target.value })
//           }
//           required
//         />

//         <input
//           type="number"
//           placeholder="Price"
//           className="w-full p-3 rounded bg-black/40"
//           value={product.price}
//           onChange={(e) =>
//             setProduct({ ...product, price: e.target.value })
//           }
//           required
//         />

//         <input
//           type="text"
//           placeholder="Category"
//           className="w-full p-3 rounded bg-black/40"
//           value={product.category}
//           onChange={(e) =>
//             setProduct({ ...product, category: e.target.value })
//           }
//           required
//         />

//         <input
//           type="text"
//           placeholder="Collection"
//           className="w-full p-3 rounded bg-black/40"
//           value={product.collection}
//           onChange={(e) =>
//             setProduct({ ...product, collection: e.target.value })
//           }
//           required
//         />

//         <textarea
//           placeholder="Description"
//           rows="3"
//           className="w-full p-3 rounded bg-black/40"
//           value={product.description}
//           onChange={(e) =>
//             setProduct({ ...product, description: e.target.value })
//           }
//         />

//         <input
//           type="file"
//           accept="image/*"
//           className="text-white"
//           onChange={(e) => setImageFile(e.target.files[0])}
//         />

//         <button
//           disabled={loading}
//           className="w-full py-3 bg-yellow-500 text-black rounded font-bold"
//         >
//           {loading ? "Adding..." : "Add Product"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AddProduct;


import { useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    collection: "",
    description: "",
  });

  const [imageFile, setImageFile] = useState(null);

  const uploadImage = async () => {
    if (!imageFile) return null;

    const fileName = `product-${Date.now()}-${imageFile.name}`;

    const { error } = await supabase.storage
      .from("products")
      .upload(fileName, imageFile);

    if (error) {
      alert("❌ Upload error: " + error.message);
      return null;
    }

    const { data } = supabase.storage
      .from("products")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const imageUrl = await uploadImage();

    const { error } = await supabase.from("products").insert({
      title: product.title,
      price: product.price,
      category: product.category,
      collection: product.collection,
      description: product.description,
      image: imageUrl,
    });

    if (error) {
      alert("❌ Insert error: " + error.message);
      setLoading(false);
      return;
    }

    alert("✅ Product added successfully!");
    navigate("/dashboard/products");
  };

  return (
    <div className="text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Add Product</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-white/10 p-6 rounded-xl border border-white/20 max-w-lg"
      >
        <input
          type="text"
          placeholder="Title"
          className="w-full p-3 rounded bg-black/40"
          value={product.title}
          onChange={(e) => setProduct({ ...product, title: e.target.value })}
          required
        />

        <input
          type="number"
          placeholder="Price"
          className="w-full p-3 rounded bg-black/40"
          value={product.price}
          onChange={(e) => setProduct({ ...product, price: e.target.value })}
          required
        />

        <input
          type="text"
          placeholder="Category"
          className="w-full p-3 rounded bg-black/40"
          value={product.category}
          onChange={(e) => setProduct({ ...product, category: e.target.value })}
          required
        />

        <input
          type="text"
          placeholder="Collection"
          className="w-full p-3 rounded bg-black/40"
          value={product.collection}
          onChange={(e) =>
            setProduct({ ...product, collection: e.target.value })
          }
          required
        />

        <textarea
          placeholder="Description"
          rows="3"
          className="w-full p-3 rounded bg-black/40"
          value={product.description}
          onChange={(e) =>
            setProduct({ ...product, description: e.target.value })
          }
        />

        <input
          type="file"
          accept="image/*"
          className="text-white"
          onChange={(e) => setImageFile(e.target.files[0])}
        />

        <button
          disabled={loading}
          className="w-full py-3 bg-yellow-500 text-black rounded font-bold"
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;