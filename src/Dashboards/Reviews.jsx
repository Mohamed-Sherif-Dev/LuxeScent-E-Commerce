import { FiStar, FiTrash } from "react-icons/fi";

const Reviews = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-yellow-400 mb-8">Customer Reviews</h1>

      <div className="space-y-6">
        {[1, 2, 3].map((r) => (
          <div
            key={r}
            className="bg-white/10 border border-white/10 rounded-xl p-5 flex justify-between items-start"
          >
            {/* Review Left */}
            <div className="flex gap-4">
              <img
                src="https://i.pravatar.cc/60"
                className="w-14 h-14 rounded-full"
              />

              <div>
                <h3 className="font-semibold">User {r}</h3>

                {/* Rating */}
                <div className="flex text-yellow-400 text-xl mt-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <FiStar key={i} />
                  ))}
                </div>

                <p className="text-gray-300 mt-2">
                  Very nice fragrance! High quality and lasts long.
                </p>
              </div>
            </div>

            <FiTrash className="text-red-400 cursor-pointer text-xl" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;