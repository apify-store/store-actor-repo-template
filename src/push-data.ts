export const pushDataCountToDataset = async (options: {
    count: number;
    actor: { pushData: (data: { id: number }[]) => Promise<void> };
}) => {
    const { count, actor } = options;
    const data = Array.from({ length: count }, (_, i) => ({ id: i }));

    await actor.pushData(data);
};
