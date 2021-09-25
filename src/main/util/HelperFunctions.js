// .toLocaleString("en-US") doesnt work because this will remove our 2 trailing decimal places
export function formatAmount(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}