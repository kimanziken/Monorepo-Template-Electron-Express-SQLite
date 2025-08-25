import { Button } from "@renderer/components/ui/button";
import type { GetProductResponseDto } from "@repo/db";

function App() {
	const product: GetProductResponseDto = {
		product: {
			id: 1234,
			name: "soap",
			price: 120,
			stock: 2,
		},
	};
	return (
		<div className="flex min-h-svh flex-col items-center justify-center">
			<Button>Click me</Button>
			<span>Got product {product.product.name}</span>
		</div>
	);
}

export default App;
