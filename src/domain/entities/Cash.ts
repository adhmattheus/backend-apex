export class Cash {
  constructor(
    public id: string,
    public balance: number,
    public openedAt: Date,
    public closedAt?: Date,
  ) {}
}
