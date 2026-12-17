namespace TradeBook;

/// <summary>
/// T13-Ex1 · STEP 1 · An abstract trade.
///   - Properties Id, Counterparty, Volume, Price, TradeDate with PRIVATE setters (no public setters anywhere).
///   - The constructor throws ArgumentOutOfRangeException when volume &lt;= 0.
/// STEP 2 · Money and quantities are decimal, never double.
/// STEP 3 · CalculateNotional() is abstract here and overridden in PhysicalTrade and FinancialTrade
///          (no "if (this is PhysicalTrade)" in the base class).
/// </summary>
public abstract class Trade
{
    public string Id { get; set; } = "";            // TODO STEP 1
    public string Counterparty { get; set; } = "";  // TODO STEP 1
    public double Volume { get; set; }              // TODO STEPS 1-2
    public double Price { get; set; }               // TODO STEPS 1-2
    public DateOnly TradeDate { get; set; }         // TODO STEP 1

    protected Trade(string id, string counterparty, double volume, double price, DateOnly tradeDate)
    {
        // TODO STEP 1: reject volume <= 0
        Id = id;
        Counterparty = counterparty;
        Volume = volume;
        Price = price;
        TradeDate = tradeDate;
    }

    public virtual double CalculateNotional() => throw new NotImplementedException("TODO STEP 3");
}
