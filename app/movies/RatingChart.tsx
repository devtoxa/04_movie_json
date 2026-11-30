"use client"

import {Movie} from '@/app/movies/page'
import React from 'react'

export default function RatingChart({movies}: { movies: Movie[] }) {
    return (
        <div>
            {
                movies.map((movie) => {
                    const rating = Number(movie.vote_average.toFixed(1))
                    const persetage = (rating / 10) * 100; //10점 만점 기준 퍼센트
                    return (
                        <div key={movie.id} className="space-y-4 bg-white p-6 rouned-xl shadow-md border border-gray-100">
                            {/* 영화제목 별점 */}
                            <div className='flex justify-between text-sm font-medium text-gray-800'>
                                <span className='truncate pr-4'>{movie.title}</span>
                                <span className='text-amber font-bold shrink-0'>* {rating} / 10</span>
                            </div>
                            {/* 막대그래프 바 */}
                            <div className='w-full border-b-gray-200 rouned-full h-3 overflow-hidden'>
                                <div className='bg-amber-400 h-full rounded-full transition-all duration-500'
                                     style={{width : `${persetage}`}}>
                                </div>
                            </div>

                        </div>

                    )
                })
            }
        </div>
    )
}
