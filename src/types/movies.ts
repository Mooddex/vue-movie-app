export interface Movie{
    id: number | string,
    name: string,
    image: string,
    description: string,
    rating : number,
    inTheaters: boolean,
    genres:string[],
}