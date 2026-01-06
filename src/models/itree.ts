interface ISlot {
  x: number;
  y: number;
  size: number;
}

interface ITree {
  id: string;
  slots: ISlot[];
}

export type { ITree, ISlot };
