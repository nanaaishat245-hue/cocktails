// import { useState, useEffect} from 'react'
// import { useNavigate, useParams } from "react-router-dom"

//  import { request } from 'graphql-request';

// const ProductDetails = () => {
//   const [product, setProduct] = useState([]);
//   const  navigate = useNavigate();
//   const  { slug } = useParams();

// useEffect(() => {
//   const fetchProduct = async () =>{
//     const { cocktail } = await request(
//       'https://api-us-east-1.graphcms.com/v2/cl4ji8xe34tjp01yrexjifxnw/master',
//             `
//               {
//               cocktails(where: {slug: "${slug}"}){
//               category
//               info
//               ingredients
//               instructions
//               image{
//               url
//               }
//                name
//               }
    
//               }
//             `
//     );

//     setProduct(cocktail);
//   };

//   fetchProduct();
// }, [slug]);


//   return (
//     <div className='contaner'>
//       <button className='btn;' onclick={() => navigate(-1)}>
//         Go Back
//       </button>
//       <div>

//          <div className='title' >
//         <h1>{product.name}</h1>
//       </div>

//       <div className='flex-container'>
//             {product.image && (
//               <img src={product.image.url} alt="" className='cocktails-img'/>
//             )}
//               <div className='cocktails-infos'>
//                 <div className='row'>
//                   <h3 className='label'>Name:</h3>
//                   <p className='text'>{product.name}</p>
//                 </div>
//                 <div className='row'>
//                   <h3 className='label'>Category:</h3>
//                   <p className='text'>{product.category}</p>
//                 </div>
//                 <div className='row'>
//                   <h3 className='label'>Info:</h3>
//                   <p className='text'>{product.info}</p>
//                 </div>
//                 <div className='row'>
//                   <h3 className='label'>Instruction:</h3>
//                   <p className='text'>{product.instruction}</p>
//                 </div>
//                 <div className='row'>
//                   <h3 className='label'>Ingredient:</h3>
//                   <p className='text'>{product.ingredient}</p>
//                 </div>
//                 </div>
//             </div>
//         </div>  
//     </div>
    
//   );
// };

// export default ProductDetails


import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { request } from 'graphql-request';

const ProductDetails = () => {
	const [product, setProduct] = useState([]);
	const navigate = useNavigate();
	const { slug } = useParams();

	useEffect(() => {
		const fetchProduct = async () => {
			const { cocktail } = await request(
				'https://api-us-east-1.graphcms.com/v2/cl4ji8xe34tjp01yrexjifxnw/master',
				`
					{ 
						cocktail(where: {slug: "${slug}"}) {
							category
							info
							ingredients
							instructions
							image {
								url
							}
							name
						}
					}
				`
			);
			setProduct(cocktail);
		};

		fetchProduct();
	}, [slug]);

	return (
		<div className="min-h-screen bg-linear-to-br from-orange-100 via-white to-yellow-100 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-5xl mx-auto">
				{/* Go Back Button */}
				<button
					onClick={() => navigate(-1)}
					className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg shadow-md transition"
				>
					← Go Back
				</button>

				{/* Title Section */}
				<div className="text-center mt-8 mb-10">
					<h1 className="text-4xl font-bold text-gray-800">
						{product.name || 'Loading...'}
					</h1>
					<div className="w-20 h-1 bg-orange-500 mx-auto mt-3"></div>
				</div>

				{/* Product Content */}
				<div className="flex flex-col lg:flex-row items-center bg-white rounded-2xl shadow-lg overflow-hidden">
					{/* Image Section */}
					{product.image && (
						<img
							src={product.image.url}
							alt={product.name}
							className="w-full lg:w-1/2 h-80 object-cover"
						/>
					)}

					{/* Product Info */}
					<div className="p-8 lg:w-1/2">
						<div className="space-y-5">
							<div>
								<h3 className="text-lg font-semibold text-gray-600">Name:</h3>
								<p className="text-gray-800">{product.name}</p>
							</div>
							<div>
								<h3 className="text-lg font-semibold text-gray-600">Category:</h3>
								<p className="text-gray-800">{product.category}</p>
							</div>
							<div>
								<h3 className="text-lg font-semibold text-gray-600">Info:</h3>
								<p className="text-gray-800">{product.info}</p>
							</div>
							<div>
								<h3 className="text-lg font-semibold text-gray-600">
									Instructions:
								</h3>
								<p className="text-gray-800">{product.instructions}</p>
							</div>
							<div>
								<h3 className="text-lg font-semibold text-gray-600">
									Ingredients:
								</h3>
								<p className="text-gray-800">{product.ingredients}</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProductDetails;