namespace TradeBook;

/// <summary>STEP 3 · Notional = Volume × Price.</summary>
public class FinancialTrade : Trade
{
    public FinancialTrade(string id, string counterparty, double volume, double price, DateOnly tradeDate)
        : base(id, counterparty, volume, price, tradeDate)
    {
    }
}
