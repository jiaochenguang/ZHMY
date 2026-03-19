import { defineStore } from "pinia";
export const useStore = defineStore("store", {
    state: () => {
        return {
            count: 0,
            isVoteId: ''
        };
    },
    actions: {
        updateLikeStatus(id: string) {
            console.log(id);
            this.isVoteId = id;
        }
    },

});