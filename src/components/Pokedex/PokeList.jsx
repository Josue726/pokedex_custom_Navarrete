import { Card } from "./Card";
import { Button } from "../Button";
import { usePokemonService } from "../../hooks/usePokemonService";
import { useEffect, useState } from "react";

export const PokeList =()=>{
    const {
        getPokemonList,
        getPokemonId,
        getPokemonImgUrl
    } = usePokemonService();
    const [page, setPage] = useState(1);
    const [data, setData] = useState(null);
    useEffect(
        ()=>{
            const loadData= async()=>{
                const resp = await getPokemonList(page);
                setData(resp);
            }
            loadData();
        },
        [page]
    );
    if(!data) return <div className="p-8 text-center">Cargando pokemones...</div>
    return (
        <>
            <section className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 p-4">
                {data.results.map((p,i)=>{
                    const id = getPokemonId(p.url);
                    return (
                        <Card
                            key={p.name}
                            id={id}
                            name={p.name}
                            defaultImgUri={getPokemonImgUrl(id)}
                            types={p.types || []}
                        />
                    )
                })}
            </section>
            <div className="flex items-center justify-center gap-6 my-4">
                {page !== 1 && (
                    <Button onClick={()=>{setPage(page-1)}}>Anterior</Button>
                )}
                <span className="font-medium">Página {page}</span>
                <Button onClick={()=>{setPage(page+1)}}>Siguiente</Button>
            </div>
        </>
    )
}