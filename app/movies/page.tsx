import RatingChart from '@/components/RatingChart';
import mockData from '@/data/movies.json'

export interface Movie {
    id: number;
    title: string;
    vote_average: number;
    release_date: string;
}

async function getMovies(): Promise<Movie[]> {
    // 실제 API 연동 코드
    // const res = await fetch (`url 주소`)
    // const data = await res.json();
    // return data.results;
    await new Promise((resolve) => setTimeout(resolve, 500)); // 0.5초 지연
    return mockData.results;
}

export default async function MoviesPage() {
    const movies = await getMovies();
    return (
        <main className='max-w-2xl mx-auto p-6'>
            <h1 className='text-2xl font-bold mb-2'>영화별 평점 그래프</h1>
            <p className='text-sm text-gray-500 mb-6'> 더미 JSON 데이터 활용 </p>
            <RatingChart movies={movies}/>

        </main>
    )

}