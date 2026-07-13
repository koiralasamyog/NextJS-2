// export default async function ItemsPage( props: PageProps<"/product/[items]">){
//     const {items} = await props.params;

//     return(
//         <div>
//             <p>This is Product {items}</p>
//         </div>
//     )
// }

import { use } from 'react';

export default function ItemsPage({ 
    params, 
}: {
    params: Promise<{ items : string }>
}) {
    const { items } = use(params);
    return(
        <div>
            <p>This is Product {items}</p>
        </div>
    )
}