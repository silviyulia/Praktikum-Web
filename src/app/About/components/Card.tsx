 
type CardProps = {
    title: string;
    description: string;
};

export default function Card({ title, description }: CardProps) {
    return (
        //<div style ={{ border: '1px solid #ddd', margin: '10px', padding: '10px' }}>
          //  <h2>{title}</h2>
            //<p>{description}</p>
        //</div>

        //flowbite card style
        <a href="/" className="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
            <h5 className="text-lg font-semibold">{title}</h5>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{description}</p>
        </a>
    );
}