export const goalsReducer = (prevState, action) => {
    switch (action.type) {
        case 'LOAD_RECOMMENDATIONS':
            return {
                ...prevState,
                srriRecommendations: action.srriRecommendations,
                personalGoals: action.personalGoals,
                isLoading: false,
                isRefreshing: false
            };
        case 'UNLOAD_RECOMMENDATIONS': // for demo purposes
            return {
                ...prevState,
                srriRecommendations: null,
                personalGoals: null,
                isLoading: false,
                isRefreshing: false
            };
        case 'REFRESH':
            return {
                ...prevState,
                isRefreshing: true
            };
    }
};

export const initialState = {
    srriRecommendations: [],
    personalGoals: [],
    isLoading: true,
    isRefreshing: false,
};