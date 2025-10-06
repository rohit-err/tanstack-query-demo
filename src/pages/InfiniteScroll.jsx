import { useInfiniteQuery } from '@tanstack/react-query'
import React, { useEffect } from 'react'
import { fetchUsers } from '../api/api'
import { useInView } from 'react-intersection-observer'
const InfiniteScroll = () => {
    const { data, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
        queryKey: ["users"],
        queryFn: fetchUsers,
        getNextPageParam: (lastPage, allPages) => {
            console.log(lastPage, allPages)
            return lastPage.length === 10 ? allPages.length + 1 : undefined;
        }

    })
    // const handleScroll = () => {
    //     const scrollTop = window.scrollY || document.documentElement.scrollTop;
    //     const windowHeight = window.innerHeight;
    //     const fullHeight = document.documentElement.scrollHeight;

    //     // 5px buffer rakha taaki pixel mismatch se miss na ho
    //     if (scrollTop + windowHeight >= fullHeight - 5) {
    //         if (hasNextPage) {
    //             fetchNextPage();
    //         }
    //     }
    // };

    const { ref, inView } = useInView()



    useEffect(() => {
        if (inView && hasNextPage) {
            fetchNextPage()
        }
    }, [hasNextPage, inView])

    return (
        <div>
            <h1>Infinite Scroll with React Query v5</h1>

            {data?.pages?.map((page, index) => (
                <ul key={index}>
                    {page.map((user) => (
                        <li
                            key={user.id}
                            style={{ padding: "10px", border: "1px solid #ccc" }}
                        >
                            <p>{user.login}</p>
                            <img
                                src={user.avatar_url}
                                alt={user.login}
                                width={50}
                                height={50}
                            />
                        </li>
                    ))}
                </ul>
            ))}
            <div ref={ref} style={{ padding: "20px", textAlign: "center" }}>
                {isFetchingNextPage
                    ? "Loading more..."
                    : hasNextPage
                        ? "Scroll down to load more"
                        : "No more users"}
            </div>
        </div>
    );
}

export default InfiniteScroll