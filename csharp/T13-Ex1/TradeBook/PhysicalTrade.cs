namespace TradeBook;

/// <summary>STEP 3 · Notional = Volume × (Price + FreightPerUnit).</summary>
public class PhysicalTrade : Trade
{
    public double FreightPerUnit { get; set; } // TODO STEPS 1-2

    public PhysicalTrade(string id, string counterparty, double volume, double price, DateOnly tradeDate, double freightPerUnit)
        : base(id, counterparty, volume, price, tradeDate)
    {
        FreightPerUnit = freightPerUnit;
    }
}
